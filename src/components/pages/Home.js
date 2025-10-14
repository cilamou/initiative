import React from 'react';
import '../../App.css';
import "./Home.css";
import { Link } from "react-router-dom";
import { Button } from "../Button";
import Footer from '../Footer';


function Home() {
    return (
        <>
        <div className="home">
            {/* sect 1 */}
            <section className="home-section home-left">
                <img
                    src="/images/hellokitty.png"
                    alt="Logo"
                    className="home-logo"
                />
                <h1 className="home-title">RCCF</h1>
            </section>

            {/* sect 2 */}
            <section className="home-section home-right">
                <h2 className="home-heading">Reopening Channels for Communication Foundation</h2>
                <p className="home-desc">
                    What we do.
                </p>
                <Button buttonStyle="btn--outline" buttonSize="btn--large">
                    JOIN US
                </Button>
            </section>
        </div>
        </>
    );
}

export default Home;

// about us & leadership, endorsements