"use client";
import { useState } from 'react';
import styled from "styled-components";
import Link from "next/link";



const CardComponent = styled.article`
    width: 100%;
    height: 251px;
    border-radius: 15px;
    background-color: #fff;
    position: relative;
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
    flex:1;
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
    cursor: pointer;
`

const NewRestau = styled.p`
    position: absolute;
    z-index: 1;
    top: 10px;
    right: 10px;
    padding: 5px 10px;
    background-color: #99E2D0;
    color: #008766;
    font-size: 14px;
    font-weight: 500;
    border-radius: 2px;
`

export default function RestaurantCard({ dataRestau }) {
    const [isLiked, setIsLiked] = useState(false);


    return (
        <CardComponent>
            <Link href={`/restaurant/${dataRestau.slug}`}>
            {dataRestau.isNew && <NewRestau>Nouveau</NewRestau>}
                <CardImage src={dataRestau.image} />
             </Link>
            <CardInfo>
                <CardTextContainer>
                    <CardTitle>{dataRestau.name}</CardTitle>
                    <CardLocation>{dataRestau.location}</CardLocation>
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