import React from 'react'
import Banner from '../../components/ui/Banner'
import Row from '../../components/ui/Row'
import requests from '../../api/requests'

export default function MainPage() {
    return (
        <div>
            <Banner />
            <Row
                title="NEXFLIX ORIGINALS"
                id="NETFLIX_ORIGINALS"
                fetchUrl={requests.fetchNetflixOriginals}
                isLargeRow />
            <Row
                title="Trending Now"
                id="TRENDING"
                fetchUrl={requests.fetchTrending} />

            <Row
                title="Top Rated"
                id="TOP_RATED"
                fetchUrl={requests.fetchTopRated} />
            <Row
                title="Action Movies"
                id="ACTION"
                fetchUrl={requests.fetchActionMovies} />
            <Row
                title="Comedy Movies"
                id="COMEDY"
                fetchUrl={requests.fetchComedyMovies} />
            <Row
                title="Horror Movies"
                id="HORROR"
                fetchUrl={requests.fetchHorrorMovies} />
            <Row
                title="Romance Movies"
                id="ROMANCE"
                fetchUrl={requests.fetchRomanceMovies} />
            <Row
                title="Documentaries"
                id="DOCUMENTARIES"
                fetchUrl={requests.fetchDocumentaries} />
        </div>
    )
}
