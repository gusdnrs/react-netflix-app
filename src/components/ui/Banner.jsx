import React, { useEffect, useState } from 'react'
import axios from '../../api/axios';
import requests from '../../api/requests';
import './Banner.css';
import styled from 'styled-components';

export default function Banner() {
    const [movie, setMovie] = useState([]);
    const [isClicked, setIsClicked] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    /**
     * Now Playing 영화 정보를 비동기 방식으로 가져오기
     */
    const fetchData = async () => {
        try {
            // 1. Now Playing 영화 정보를 가져오기
            const request = await axios.get(requests.fetchNowPlaying);

            // 2. 여러개의 영화중 랜덤한 1개의 영화 정보를 가져오기
            const movieRandomNum = Math.floor(Math.random() * request.data.results.length);
            const movieId = request.data.results[movieRandomNum].id;

            // 3. 가저온 영화의 더 상세한 정보를 가져오기
            const { data: movieDetail } = await axios.get(`movie/${movieId}`, {
                params: {
                    append_to_response: 'videos'
                },
            });
            setMovie(movieDetail);
            console.log(movieDetail);

        } catch (error) {
            // 2. 에러 처리
            console.log("데이터를 가져오지 못했습니다.", error);
        }
    }

    /**
     * @param {*} str 
     * @param {*} n 
     * @returns 
     * 문자열이 n보다 길면 n-1까지의 문자열을 반환하고 마지막에 ...을 추가
     */
    const truncate = (str, n) => {
        const strLength = str ? str.length : null;
        const result = strLength > n ? str.substring(0, n - 1) + "..." : str;
        return result;
    }

    if (!isClicked) {
        return (
            <header
                className="banner"
                style={{
                    backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie.backdrop_path}")`
                }}>
                <div className="banner__contents">
                    <h1 className="banner__title">
                        {movie.title || movie.original_title}
                    </h1>

                    <div className="banner__buttons">
                        <button
                            onClick={() => setIsClicked(true)}
                            className="banner__button play">
                            Play
                        </button>
                        <button className="banner__button info">
                            More Information
                        </button>
                    </div>

                    <h1 className="banner__description">
                        {truncate(movie.overview, 100)}
                    </h1>
                </div>
                <div className="banner--fadeBottom" />
            </header>
        );
    } else {
        return (
            <Container>
                <HomeContainer>
                    <Iframe
                        src={`https://www.youtube.com/embed/${movie.videos.results[0].key}?autoplay=1&controls=0&fs=0&loop=1&mute=1&playlist=${movie.videos.results[0].key}`}
                        title="YouTube video player"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    />
                </HomeContainer>
            </Container>
        );
    }
}

const Container = styled.div`
    position: fixed;
    top: 0;
    width: 100%;
    height: 100vh;
    box-sizing: border-box;
    z-index: 1;
    display: flex;
    flex-flow: column nowrap;
    justify-content: center;
    align-items: center;
`;

const HomeContainer = styled.div`
    width: 100%;
    height: 100%;
`;

const Iframe = styled.iframe`
    width: 100%;
    height: 100%;
    z-index: -1;
    opacity: 0.8;
    border: none;
    
    &::after {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
    }
`;