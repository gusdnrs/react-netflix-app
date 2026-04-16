import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import axios from '../../api/axios';
import './DetailPage.css';

export default function DetailPage() {
    const { movieId } = useParams();
    const [movie, setMovie] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const request = await axios.get(
                    `/movie/${movieId}`
                );
                setMovie(request.data);
                setLoading(false);
            } catch (error) {
                console.error("영화 정보를 가져오는데 실패했습니다.", error);
                setLoading(false);
            }
        }
        fetchData();
    }, [movieId])

    if (loading) return <div className="detail-page">...loading</div>;

    const imageUrl = movie.backdrop_path 
        ? `https://image.tmdb.org/t/p/original/${movie.backdrop_path}`
        : null;

    return (
        <section className="detail-page">
            <div className="detail-page__container">
                {imageUrl ? (
                    <img
                        className='detail-page__poster-img'
                        src={imageUrl}
                        alt="poster"
                    />
                ) : (
                    <div className="detail-page__no-image">
                        <span>No Backdrop Image Available</span>
                    </div>
                )}
                
                <div className="detail-page__content">
                    <div className="detail-page__info">
                        <span>평점 : {movie.vote_average?.toFixed(1) || "N/A"}</span>
                        <span className="detail-page__date">
                            {movie.release_date || movie.first_air_date || "날짜 정보 없음"}
                        </span>
                    </div>

                    <h2 className="detail-page__title">
                        {movie.title || movie.name || movie.original_name}
                    </h2>

                    <p className="detail-page__overview">
                        {movie.overview || "설명이 등록되어 있지 않습니다."}
                    </p>
                </div>
            </div>
        </section>
    )
}
