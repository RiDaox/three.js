import React from 'react';
import {navLinks} from "../constants/";


const NaveBar = () => {
    return (
        <header>
            <nav>
                <img src="/logo.svg" alt="Appel Logo" />

                <ul>
                    {navLinks.map(( {label}) => (
                        <li key={label}>
                            <a herf={label}>{label}</a>
                        </li>
                    ))}
                </ul>

                <div className="flex-center gap-3">
                    <button>
                        <img src="/search.svg" alt="Search" />
                    </button>
                    <button>
                        <img src="/cart.svg" alt="Cart" />
                    </button>
                </div>
            </nav>
        </header>
    )
}
export default NaveBar