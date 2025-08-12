import clsx from "clsx"
import gsap from "gsap"
import { useWindowScroll } from "react-use"
import { useEffect, useRef, useState } from "react"
import { TiLocationArrow } from "react-icons/ti"

import Button from "./Button"

const navItems = [ "Nexus", "Vault", "Prologue", "About", "Contact"];

const Navbar = () => {
    // State dor toggling audio and visual indicator
    const [isAudioPlaying, setIsAudioPlaying] = useState(false);
    const [isIndicatorActive, setIsIndicatorActive] = useState(false);

    // Ref for audio and navigation container
    const audioElementRef = useRef(null);
    const navContainerRef = useRef(null);

    const { y : currentScrollY } = useWindowScroll();
    const [isNavVisible, setIsNavVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    // Manage audio playback
}