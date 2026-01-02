from sqlalchemy import Column, String, Integer
from database import Base


class Movie(Base):
    __tablename__ = 'movies'

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    ratings = Column(Integer)
    release_date = Column(String)
    overview = Column(String)
    genre = Column(String)