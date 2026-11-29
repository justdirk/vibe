#!/usr/bin/env python3
"""/chat/ feature list layout (idempotent).

`.incl div{display:flex}` also matched the inner text div of each row, so the
bold title became its own squeezed flex column ("Chat, / with a / coach").
Scope the flex rule to the direct row children only.
"""
assert open("CNAME").read().strip() == "dirk.it"
p = "chat/index.html"
s = open(p, encoding="utf-8").read()
a, b = "  .incl div{display:flex;gap:18px;", "  .incl>div{display:flex;gap:18px;"
if b not in s:
    if a not in s:
        raise SystemExit(f"{p}: anchor not found")
    open(p, "w", encoding="utf-8").write(s.replace(a, b, 1))
    print("chat: feature-row flex scoped")
