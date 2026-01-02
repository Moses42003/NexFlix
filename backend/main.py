from fastapi import FastAPI, Depends, status
from sqlalchemy.orm import Session
from database import get_db, create_tables
from typing import List
from schemas import MovieBase, MovieCreate
from models import Movie
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# origin = [
#     "*"
# ]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=['*'],
    allow_credentials=['*'],
    allow_headers=['*'],
)

create_tables()

@app.get("/movies/all")
def get_all_movies(db: Session = Depends(get_db)) -> List[MovieBase]:
    movies = db.query(Movie).all()

    return movies


@app.post("/movie/add")
def create_movie(request: MovieCreate, db: Session = Depends(get_db)) -> MovieBase:
    movie = Movie(
        title=request.title,
        ratings=request.ratings,
        release_date=request.release_date,
        genre=request.genre,
        overview=request.overview,
    )

    db.add(movie)
    db.commit()
    db.refresh(movie)

    return movie

@app.get("/movie/{movie_id}")
def get_movie_details_by_id(movie_id: int, db: Session = Depends(get_db)) -> MovieBase:
    movie = db.query(Movie).filter(Movie.id == movie_id).first()

    return movie

@app.get("/search/movie/{movie_name}")
def search_by_name(movie_name: str, db: Session = Depends(get_db)) -> List[MovieBase]:
    movies = db.query(Movie).filter(Movie.title == movie_name).all()

    return movies
