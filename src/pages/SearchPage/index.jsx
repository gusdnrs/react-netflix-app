import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import axios from '../../api/axios';
import './SearchPage.css';
import { useDebounce } from '../../hooks/useDebounce';

export default function SearchPage() {
    const navigate = useNavigate();
    /**
     * 검색 결과를 저장하는 상태
     */
    const [searchResults, setSearchResults] = useState([]);

    /**
     * @returns 검색한 결과를 query로 반환
     * query에서 q(검색어)를 가져옴
     */
    const useQuery = () => {
        return new URLSearchParams(useLocation().search);
    }
    let query = useQuery();
    const debouncedSearchTerm = useDebounce(query.get('q'), 500);

    /**
     * debouncedSearchTerm이 변경될 때마다 fetchSearchMovie 함수를 호출
     * debouncedSearchTerm이 없으면 return
     */
    useEffect(() => {
        if (!debouncedSearchTerm) return;
        fetchSearchMovie(debouncedSearchTerm);
    }, [debouncedSearchTerm]);

    /**
     * debouncedSearchTerm으로 검색한 결과를 가져오기
     */
    const fetchSearchMovie = async (debouncedSearchTerm) => {
        try {
            const request = await axios.get(
                `/search/multi?include_adult=false&query=${debouncedSearchTerm}`
            )
            setSearchResults(request.data.results);
            // console.log("searchResults :", searchResults);
        } catch (error) {
            console.log("데이터를 가져오지 못했습니다.", error);
        }
    }

    /**
     * 검색 결과를 렌더링
     */
    const renderSearchResults = () => {

        return searchResults.length > 0 ? (
            <section className="search-container">
                {searchResults.map((movie) => {
                    if (movie.backgrop_path !== null && movie.media_type !== 'person') {
                        const movieImageUrl = "https://image.tmdb.org/t/p/w500/" + movie.backdrop_path;
                        return (
                            <div className="movie" key={movie.id}>
                                <div
                                    className="movie__column-poster"
                                    onClick={() => navigate(`/${movie.id}`)}>
                                    <img
                                        className='movie__poster'
                                        src={movieImageUrl}
                                        alt={movie.title} />
                                </div>
                            </div>
                        )
                    }
                })}
            </section>
        ) : (
            <div className="no-results">
                <div className="no-results__text">
                    <p>'{debouncedSearchTerm}'에 대한 검색 결과가 없습니다.</p>
                </div>
            </div>
        )
    }

    return renderSearchResults();
}

/**
 * 리액트 라우터 v6 이상에서는 이 과정을 더 줄여주는 useSearchParams라는 전용 Hook을 제공하여 사용
 */
// import React from 'react'
// import { useSearchParams } from 'react-router-dom'

// export default function SearchPage() {
//     const [searchParams] = useSearchParams();
//     const searchTerm = searchParams.get('q');

//     console.log('searchTerm :', searchTerm);
//     return (
//         <div>SearchPage</div>
//     )
// }
