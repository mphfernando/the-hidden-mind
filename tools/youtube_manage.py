"""tools/youtube_manage.py — retitle videos and build playlists (YouTube Data API v3).

  python3 tools/youtube_manage.py --plan channel/fixes/2026-12-07.json [--dry]

Plan JSON: {"retitle": {"<videoId>": "New title"}, "playlists": [{"title": ..., "description": ..., "videos": [ids]}]}
Token: OAuth access token injected by the proxy for www.googleapis.com, scope youtube.force-ssl (or youtube).
Retitling keeps the existing description, tags and category (videos.update needs the full snippet).
"""
import argparse, json, sys, urllib.error, urllib.parse, urllib.request
API = "https://www.googleapis.com/youtube/v3"

def call(method, path, params=None, body=None):
    url = f"{API}/{path}" + ("?" + urllib.parse.urlencode(params) if params else "")
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, method=method,
                                 headers={"Authorization": "Bearer proxy-injected", "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r: return json.load(r)
    except urllib.error.HTTPError as e:
        b = e.read().decode(errors="replace")
        try: m = json.loads(b)["error"]["message"]
        except Exception: m = b[:300]
        raise RuntimeError(f"HTTP {e.code}: {m}")

ap = argparse.ArgumentParser(); ap.add_argument("--plan", required=True); ap.add_argument("--dry", action="store_true"); a = ap.parse_args()
plan = json.load(open(a.plan)); log = {"retitled": {}, "playlists": {}, "errors": []}
for vid, title in plan.get("retitle", {}).items():
    try:
        sn = call("GET", "videos", {"part": "snippet", "id": vid})["items"][0]["snippet"]
        old = sn["title"]; body = {"id": vid, "snippet": {"title": title[:100], "description": sn.get("description", ""), "tags": sn.get("tags", []), "categoryId": sn.get("categoryId", "27")}}
        if not a.dry: call("PUT", "videos", {"part": "snippet"}, body)
        log["retitled"][vid] = [old, title]; print(f"retitled {vid}: {old!r} -> {title!r}")
    except Exception as e: log["errors"].append([vid, str(e)]); print("ERROR", vid, e);
for pl in plan.get("playlists", []):
    try:
        pid = "DRY" if a.dry else call("POST", "playlists", {"part": "snippet,status"}, {"snippet": {"title": pl["title"], "description": pl.get("description", "")}, "status": {"privacyStatus": "public"}})["id"]
        print("playlist", pl["title"], pid)
        for v in pl["videos"]:
            if not a.dry: call("POST", "playlistItems", {"part": "snippet"}, {"snippet": {"playlistId": pid, "resourceId": {"kind": "youtube#video", "videoId": v}}})
        log["playlists"][pl["title"]] = {"id": pid, "videos": pl["videos"]}
    except Exception as e: log["errors"].append([pl["title"], str(e)]); print("ERROR", pl["title"], e)
json.dump(log, open(a.plan.replace(".json", "_result.json"), "w"), indent=1, ensure_ascii=False)
if log["errors"]: sys.exit(1)
