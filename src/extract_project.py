"""캐시된 팀 HTML(Next.js 스트림)에서 '?tab=project' 탭의 Summary 와 Project Details 를 뽑는다."""
import json, re
from html import escape
from html.parser import HTMLParser

ALLOWED = {"h2", "h3", "h4", "p", "ul", "ol", "li", "br", "strong", "em", "a", "img"}
IMG_HOST = "https://assets.spaceappschallenge.org/"
CHUNK = re.compile(r"\n?([0-9a-f]+):T([0-9a-f]+),")
MD_LINK = re.compile(r"\[([^\]]+)\]\((https?://[^)\s]+)\)")


class _Sanitizer(HTMLParser):
    """허용 태그만 남기고 속성은 a[href]·img[src,alt] 만 허용한다. iframe·script 등은 내용째 버린다."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out, self.skip = [], 0

    def handle_starttag(self, tag, attrs):
        if tag in ("iframe", "script", "style"):
            self.skip += 1
        if self.skip or tag not in ALLOWED:
            return
        a = dict(attrs)
        if tag == "a":
            href = a.get("href") or ""
            if not href.startswith(("http://", "https://")):
                return
            self.out.append(f'<a href="{escape(href)}" target="_blank" rel="noopener">')
        elif tag == "img":
            src = a.get("src") or ""
            if src.startswith(IMG_HOST):
                self.out.append(f'<img src="{escape(src)}" alt="{escape(a.get("alt") or "")}" loading="lazy">')
        else:
            self.out.append(f"<{tag}>")

    def handle_endtag(self, tag):
        if tag in ("iframe", "script", "style"):
            self.skip -= 1
        elif not self.skip and tag in ALLOWED - {"br", "img"}:
            self.out.append(f"</{tag}>")

    def handle_data(self, data):
        if not self.skip:
            self.out.append(escape(data))


def sanitize(html):
    p = _Sanitizer()
    p.feed(html)
    return "".join(p.out)


def stream(page):
    """Next.js self.__next_f.push 문자열 조각을 이어 붙인 전체 스트림(UTF-8 바이트)."""
    pushed = re.findall(r'self\.__next_f\.push\(\[1,"((?:[^"\\]|\\.)*)"\]\)', page)
    return "".join(json.loads(f'"{s}"') for s in pushed).encode()


def chunks(raw):
    """'ID:T<길이>,' 로 선언된 텍스트 덩어리를 {ID: 텍스트} 로 바이트 길이대로 잘라 낸다."""
    text = raw.decode()
    out = {}
    for m in CHUNK.finditer(text):
        start = len(text[:m.end()].encode())
        out[m[1]] = raw[start:start + int(m[2], 16)].decode()
    return out


def references(raw, cs, field):
    """projectDetails 의 문자열 필드(예: dataReferences)를 읽는다. 값이 "$ID" 면 덩어리를 찾아 마크다운 링크 [(제목, 주소)] 로 바꾼다."""
    m = re.search(rf'"{field}":"(.*?)"[,}}]', raw.decode())
    if not m:
        return []
    text = cs.get(m[1][1:], "") if m[1].startswith("$") else m[1]
    return MD_LINK.findall(text)


def inline_field(raw, cs, field):
    """Project 객체의 문자열 필드(예: summary, details). 값이 "$ID" 면 덩어리에서, 아니면 JSON 이스케이프된 본문을 그대로 읽는다."""
    m = re.search(rf'"__typename":"Project".*?"{field}":"((?:[^"\\]|\\.)*)"', raw.decode())
    if not m:
        return ""
    return cs.get(m[1][1:], "") if m[1].startswith("$") else json.loads(f'"{m[1]}"')


def extract(page):
    """{summary, details, dataRefs, projectRefs} 를 돌려준다. Project Details 는 '<' 로 시작하는 가장 긴 덩어리, Summary 는 그 앞의 일반 텍스트 덩어리다."""
    raw = stream(page)
    cs = chunks(raw)
    html = [c for c in cs.values() if c.startswith("<")]
    if html:
        details = max(html, key=len)
        before = list(cs.values())[:list(cs.values()).index(details)]
        summary = next((c for c in before[::-1] if len(c) > 100 and c[0] not in "<[{"), "") or inline_field(raw, cs, "summary")
    else:  # 본문이 짧으면 덩어리로 빼지 않고 Project 객체 안에 문자열로 바로 들어 있다
        details = inline_field(raw, cs, "details")
        if not details:
            return None
        summary = inline_field(raw, cs, "summary")
    return {"summary": summary.strip(), "details": sanitize(details),
            "dataRefs": references(raw, cs, "dataReferences"), "projectRefs": references(raw, cs, "projectReferences")}


PROJECT_NAME = re.compile(r'"__typename":"Project","id":"[^"]*","name":"((?:[^"\\]|\\.)*)"')


def extract_project_name(page):
    """팀 페이지의 프로젝트 이름. 프로젝트 객체가 없거나 이름이 비어 있으면 None."""
    m = PROJECT_NAME.search(stream(page).decode())
    return (json.loads(f'"{m[1]}"').strip() or None) if m else None


def extract_members(page):
    """팀 페이지의 팀원 목록 [{name, country, avatar, owner}]. 순서는 원본을 따르고, 아바타나 축소본(HEIC 원본 등)이 없으면 avatar 는 None."""
    text = stream(page).decode()
    team, _ = json.JSONDecoder().raw_decode(text, text.index('{"__typename":"TeamPage",'))
    return [{"name": u["fullName"], "country": u["country"],
             "avatar": ((u["avatar"] or {}).get("rendition") or {}).get("url"),
             "owner": m["user"] == team["owner"]}
            for m in team["memberships"] for u in [m["userDetails"]]]


YOUTUBE_IFRAME = re.compile(r'<iframe[^>]*></iframe>')
YOUTUBE_ID = re.compile(r'\ssrc="https://www\.youtube\.com/embed/([\w-]+)')
IFRAME_TITLE = re.compile(r'\stitle="([^"]*)"')


def youtube_link(m):
    vid, title = YOUTUBE_ID.search(m[0]), IFRAME_TITLE.search(m[0])
    return f'<p><a href="https://www.youtube.com/watch?v={vid[1]}">▶ {title[1] if title else "YouTube"}</a></p>' if vid else ""


def challenge_field(raw, cs, field):
    """챌린지 페이지 props 의 문자열 필드(detailsContent·resourcesTabContent). 값이 "$ID" 면 덩어리에서, 아니면 JSON 이스케이프된 본문을 그대로 읽는다."""
    m = re.search(rf'"{field}":"((?:[^"\\]|\\.)*)"', raw.decode())
    if not m:
        return ""
    return cs.get(m[1][1:], "") if m[1].startswith("$") else json.loads(f'"{m[1]}"')


def challenge_html(html):
    """위지윅 HTML → 허용 태그만 남긴 HTML. b·i 는 strong·em 으로 바꾸고, 유튜브 iframe 은 영상 링크로 바꾼다."""
    html = YOUTUBE_IFRAME.sub(youtube_link, html)
    html = re.sub(r"<(/?)b(?=[\s>])", r"<\1strong", html)
    html = re.sub(r"<(/?)i(?=[\s>])", r"<\1em", html)
    return re.sub(r"(<p>\s*</p>)+", "", sanitize(html))


def extract_challenge(page):
    """{difficulty, skills, details, resources}. details 는 Details 탭, resources 는 Resources 탭 본문이다."""
    raw = stream(page)
    cs, text = chunks(raw), raw.decode()
    meta = re.search(r'"categories":\[(.*?)\],"skills":(\[.*?\])', text)
    return {
        "difficulty": re.findall(r'"name":"([^"]+)"', meta[1]) if meta else [],
        "skills": json.loads(meta[2]) if meta else [],
        "details": challenge_html(challenge_field(raw, cs, "detailsContent")),
        "resources": challenge_html(challenge_field(raw, cs, "resourcesTabContent")),
    }
