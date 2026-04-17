"use client";
import { useState } from 'react';
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


const CardComponent = styled.article`
    width: 100%;
    height: 251px;
    border-radius: 15px;
    background-color: #fff;
`

const CardImage = styled.img`
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 15px 15px 0 0 ;
`

const CardInfo = styled.div`
    width: 100%;
    height: auto;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding: 0 18px;
`

const CardTextContainer = styled.div`
    display: flex;
    flex-direction: column;
`


const CardTitle = styled.h3`
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 0px;
`

const CardLocation = styled.p`
    font-size: 17px;
    font-weight: 300;
`

const CardLike = styled.div`
    width: 22px;
    height: 22px;
`

export default function RestaurantCard({ name = 'Thomas', location = 'Paris, Belleville', imgSrc = '/images/restaurants/stil-u2Lp8tXIcjw-unsplash.jpg' }) {
    const [isLiked, setIsLiked] = useState(false);


    return (
        <CardComponent>
            <CardImage src={`${imgSrc}`} />
            <CardInfo>
                <CardTextContainer>
                    <CardTitle>{name}</CardTitle>
                    <CardLocation>{location}</CardLocation>
                </CardTextContainer>
                <CardLike>
                    {isLiked ? (
                        <img src="/icons/Vector.svg" alt="like icon"
                        onClick={() => setIsLiked(!isLiked)}
                    /> ) : (
                        <img src="/icons/Like.svg" alt="liked icon"
                        onClick={() => setIsLiked(!isLiked)}
                    />)}
                
                </CardLike>
            </CardInfo>
        </CardComponent>
    )
}