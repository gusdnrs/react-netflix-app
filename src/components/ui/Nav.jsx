import { useState, useEffect } from "react";
import logo from "../../assets/netflix_logo.svg";
import avatar from "../../assets/netflix_avatar.png";
import "./Nav.css";
import { useNavigate } from "react-router-dom";

export default function Nav() {
    const [show, setShow] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        setSearchValue(e.target.value);
        navigate(`/search?q=${e.target.value}`);
    }

    useEffect(() => {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                setShow(true);
            } else {
                setShow(false);
            }
        });

        return () => {
            window.removeEventListener("scroll", () => { });
        }
    }, []);


    return (
        <nav className={'nav ' + (show ? 'nav__black' : '')}>
            <img
                src={logo}
                alt="Netflix logo"
                className="nav__logo"
                onClick={() => window.location.reload()} />
            <input
                type="text"
                value={searchValue}
                onChange={handleChange}
                className="nav__input"
                placeholder="제목" />
            <img
                alt="User logged"
                src={avatar}
                className="nav__avatar" />
        </nav>
    );
};
