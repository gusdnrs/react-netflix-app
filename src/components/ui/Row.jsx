import { useEffect, useState, useRef } from 'react';
import axios from '../../api/axios';
import MovieModal from '../movieModal/index';
import './Row.css';

export default function Row({ title, id, fetchUrl, isLargeRow }) {
    const [movies, setMovies] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [movieSelected, setMovieSelected] = useState({});
    const rowRef = useRef(null);

    useEffect(() => {
        fetchMovieData();
    }, [])

    const fetchMovieData = async () => {
        const requests = await axios.get(fetchUrl);
        setMovies(requests.data.results);
    }

    const handleClick = (direction) => {
        if (rowRef.current) {
            const { scrollLeft, clientWidth } = rowRef.current;

            const scrollTo =
                direction === "left"
                    ? scrollLeft - clientWidth
                    : scrollLeft + clientWidth;

            rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
        }
    }
    const handleMovieClick = (movie) => {
        setModalOpen(true);
        setMovieSelected(movie);
    }


    return (
        <section className='row'>
            <h2>{title}</h2>
            <div className="slider">
                <div className="slider__arrow-left">
                    <span
                        className="arrow"
                        onClick={() => handleClick("left")}
                    >{"<"}</span>
                </div>
                <div
                    ref={rowRef}
                    id={id}
                    className="row__posters">
                    {movies.map((movie) => {
                        return (
                            <img
                                key={movie.id}
                                className={"row__poster " + (isLargeRow ? "row__posterLarge" : "")}
                                src={"https://image.tmdb.org/t/p/original/" + (isLargeRow ? movie.poster_path : movie.backdrop_path)}
                                alt={movie.name}
                                loading='lazy'
                                onClick={() => handleMovieClick(movie)}
                            />
                        );
                    })}
                </div>
                <div className="slider__arrow-right">
                    <span
                        className="arrow"
                        onClick={() => handleClick("right")}
                    >{">"}</span>
                </div>
            </div>
            {
                modalOpen ? <MovieModal {...movieSelected} setModalOpen={setModalOpen} /> : null
            }
        </section>
    )
}
