"""Fixed presentation artifacts, protected by the application's access middleware."""
import json
from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import FileResponse, RedirectResponse

from ..config import ROOT

router = APIRouter()


@router.get("/how-this-works")
def how_this_works(request: Request):
    from .web import render, session_for
    guide = json.loads((ROOT / "config" / "workspace-guide.json").read_text(encoding="utf-8"))
    with session_for(request) as session:
        return render(request, "how_this_works.html", session, guide=guide)


@router.get("/sprint-review")
def sprint_review():
    return RedirectResponse("/how-this-works", status_code=302)


@router.get("/sprint-review/handout")
def sprint_handout():
    path = ROOT / "docs" / "sprint-review.pdf"
    if not path.is_file():
        raise HTTPException(404, "The internal meeting handout is not installed.")
    return FileResponse(path, media_type="application/pdf")
