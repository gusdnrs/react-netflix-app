import React from 'react'
import styled from 'styled-components'

export default function Footer() {
    return (
        <FooterContainer>
            <FooterContent>
                <FooterLinkContainer>
                    <FooterLinkTitle>넷플릭스 대한민국</FooterLinkTitle>
                    <FooterLinkContent>
                        <FooterLink href="https://www.netflix.com/kr/browse/genre/839338">넷플릭스 소개</FooterLink>
                        <FooterLink href="https://help.netflix.com/">고객센터</FooterLink>
                        <FooterLink href="https://media.netflix.com/">미디어 센터</FooterLink>
                        <FooterLink href="https://help.netflix.com/legal/termsofuse">이용약관</FooterLink>
                        <FooterLink href="https://help.netflix.com/legal/privacy">개인정보보호정책</FooterLink>
                        <FooterLink href="https://help.netflix.com/ko/node/412">자주묻는 질문</FooterLink>
                        <FooterLink href="https://help.netflix.com/contactus">문의하기</FooterLink>
                        <FooterLink href="https://help.netflix.com/legal/notices">법적 고지</FooterLink>
                    </FooterLinkContent>
                    <FooterDescContainer>
                        <FooterDescRights>© 2026 Netflix, Inc.</FooterDescRights>
                    </FooterDescContainer>
                </FooterLinkContainer>
            </FooterContent>
        </FooterContainer>
    )
}

const FooterContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 40px 0;
    border-top: 1px solid rgb(25, 25, 25);
    width: 100%;
    position: relative;
    z-index: 100;
    
    @media(max-width: 769px) {
        padding: 20px 20px 30px 20px;
    }
`;

const FooterContent = styled.div``;
const FooterLinkContainer = styled.div`
    width: 500px;

    @media(max-width: 769px) {
        width: 100%;
    }
`;
const FooterLinkTitle = styled.h1`
    color: gray;
    font-size: 17px;    
`;
const FooterLinkContent = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    margin-top: 35px;

    @media(max-width: 769px) {
        margin-top: 26px;
    }
`;
const FooterLink = styled.a`
    color: gray;
    font-size: 14px;
    width: 110px;
    margin-bottom: 21px;
    text-decoration: none;

    &:hover {
        text-decoration: underline;
    }

    @media(max-width: 769px) {
        font-size: 14px;
        margin-bottom: 16px;
`;
const FooterDescContainer = styled.div`
    margin-top: 30px;

    @media(max-width: 769px) {
        margin-top: 20px;
    }
`;
const FooterDescRights = styled.h2`
    color: white;
    font-size: 14px;
    text-align: center;
`;