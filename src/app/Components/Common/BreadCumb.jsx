"use client"
import { useEffect } from "react";
import loadBackgroudImages from "./loadBackgroudImages";
import Link from "next/link";

const FALLBACK_BG = "/assets/img/bg/bg-placeholder.svg";

const BreadCumb = ({ Title, bgimg }) => {
    
    useEffect(() => {
        loadBackgroudImages();
      }, []);

    const resolvedBg = bgimg?.startsWith("/assets/img/bg/") ? FALLBACK_BG : (bgimg || FALLBACK_BG);

    return (

        <div className="breadcumb-section">
        <div className="breadcumb-wrapper" data-background={resolvedBg}>
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="breadcumb-content">
                            <h1 className="breadcumb-title">{Title}</h1>
                            <ul className="breadcumb-menu">
                                <li><Link href="/">Home</Link></li>
                                <li className="text-white">/</li>
                                <li className="active">{Title}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    );
};

export default BreadCumb;