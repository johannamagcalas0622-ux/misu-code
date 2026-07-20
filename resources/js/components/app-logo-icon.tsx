import { ImgHTMLAttributes } from 'react';
import myLogo from './logo.png';

export default function AppLogoIcon(props: ImgHTMLAttributes<HTMLImageElement>) {
    return (
        <img 
            {...props}
            src={myLogo}
            alt="Application Logo"
            className={`object-contain ${props.className || ''}`}
        />
    );
}