"""2026 Global Nominees 팀 목록을 받아 data/cache/nominees.json 에 저장한다.

https://www.spaceappschallenge.org/2026/awards/global-nominees/ 페이지가 쓰는 것과 같은
teams 쿼리에 nomination 필터를 걸어 팀 id 와 경로만 받는다 (팀 데이터와 대조하는 용도).
캐시가 있으면 다시 받지 않는다. 다시 받으려면 --refresh.
"""
import base64, json
from crawl import API, BASE, CACHE, EVENT_ID, PAGE_SIZE, REFRESH, curl

NOMINATION_ID = "aWQ6ODM="  # 2026 Global Nomination
PATH = CACHE / "nominees.json"

QUERY = """query N($first:Int!,$after:String,$filtering:[Filter!]){teams(first:$first,after:$after,filtering:$filtering){
totalCount edges{node{id meta{relativeUrl}}}}}"""


def fetch(offset):
    after = base64.b64encode(f"offset:{offset - 1}".encode()).decode() if offset else ""
    body = json.dumps([{"operationName": "N", "query": QUERY, "variables": {
        "first": PAGE_SIZE, "after": after,
        "filtering": [{"field": "event", "value": EVENT_ID, "compare": "id"},
                      {"field": "nomination", "value": NOMINATION_ID, "compare": "id"}]}}])
    res = json.loads(curl([API, "-H", "content-type: application/json", "-H", f"origin: {BASE}",
                           "-H", "apollo-require-preflight: true", "-d", body]))[0]
    if "errors" in res:
        raise RuntimeError(res["errors"])
    return res["data"]["teams"]


def main():
    if PATH.exists() and not REFRESH:
        print(f"[nominees] 캐시 사용 {len(json.loads(PATH.read_text()))}팀")
        return
    first = fetch(0)
    total = first["totalCount"]
    teams = {}
    for page in [first, *(fetch(o) for o in range(PAGE_SIZE, total, PAGE_SIZE))]:
        for e in page["edges"]:
            teams[e["node"]["id"]] = e["node"]["meta"]["relativeUrl"]
    if len(teams) != total:
        raise RuntimeError(f"수집 {len(teams)}팀 != 전체 {total}팀")
    rows = sorted(({"id": i, "path": p} for i, p in teams.items()), key=lambda r: r["path"])
    PATH.write_text(json.dumps(rows, ensure_ascii=False, indent=0))
    print(f"[nominees] {len(rows)}팀 저장")


if __name__ == "__main__":
    main()
