import React from 'react'
import { useNavigate } from 'react-router-dom';
import './Footer.css'

const Footer = () => {
    return (
        <>
            <div id='f'>
                <div id='footer'>
                    <div className="collective">
                        <h4>Crafting intelligent solutions with BCA from VNSGU, currently Sem 5.</h4>
                        <h4>Preparing for Master's in AI/ML(Germany)</h4>
                    </div>
                    <div id="l">
                        <li onClick={() => (window.location.href = '/')}>Home</li>
                        <li onClick={() => (window.location.href = '/about')}>About</li>
                        <li onClick={() => (window.location.href = '/projects')}>Projects</li>
                        <li onClick={() => (window.location.href = '/contact')}>Contact</li>
                    </div>
                    <div className="o-l">
                        <div>
                            <li onClick={() => (window.location.href = 'https://github.com/Code-002-Coder',"_blank")}>GitHub</li>
                            <li onClick={() => (window.location.href = 'https://linkedin.com',"_blank")}>LinkedIn</li>
                        </div>
                        <div id='c'>
                            <p>Current Focus: Built and deployed machine learning models(Python, Scikit-learn) for real-world applications.</p>
                        </div>
                    </div>
                </div>
                <p>&copy; 2026 Avadh Agravat. All rights reserved.</p>
            </div>
        </>
    )
}

export default Footer
