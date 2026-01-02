from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime


class MovieBase(BaseModel):
    id: int
    title: str
    ratings: int
    release_date: str
    overview: str
    genre: str


class MovieCreate(BaseModel):
    title: str
    ratings: int
    release_date: str
    overview: str
    genre: str

