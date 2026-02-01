import { useEffect, useState, useRef } from 'react';
import axios from '../../api/axios';
import MovieModal from '../movieModal/index';
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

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
            <Swiper
                modules={[Navigation, Pagination, Scrollbar, A11y]}
                navigation
                pagination={{ clickable: true }}
                scrollbar={{ draggable: true }}
                loop={movies.length >= 6}
                breakpoints={{
                    1378: {
                        slidesPerView: 6,
                        slidesPerGroup: 6,
                    },
                    998: {
                        slidesPerView: 5,
                        slidesPerGroup: 5,
                    },
                    625: {
                        slidesPerView: 4,
                        slidesPerGroup: 4,
                    },
                    0: {
                        slidesPerView: 3,
                        slidesPerGroup: 3,
                    },
                }}
            >
                <div
                    ref={rowRef}
                    id={id}
                    className="row__posters">
                    {movies.map((movie) => {
                        return (
                            <SwiperSlide>
                                <img
                                    key={movie.id}
                                    className={"row__poster " + (isLargeRow ? "row__posterLarge" : "")}
                                    src={"https://image.tmdb.org/t/p/original/" + (isLargeRow ? movie.poster_path : movie.backdrop_path)}
                                    alt={movie.name}
                                    loading='lazy'
                                    onClick={() => handleMovieClick(movie)}
                                />
                            </SwiperSlide>
                        );
                    })}
                </div>
            </Swiper>
            {
                modalOpen ? <MovieModal {...movieSelected} setModalOpen={setModalOpen} /> : null
            }
        </section>
    )
}
