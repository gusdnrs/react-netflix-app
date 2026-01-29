import { useState, useEffect } from "react";
import logo from "../../assets/netflix_logo.svg";
import avatar from "../../assets/netflix_avatar.png";
import "./Nav.css";

export default function Nav() {
    const [show, setShow] = useState(false);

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
            <img
                alt="User logged"
                src={avatar}
                className="nav__avatar" />
        </nav>
    );
};
