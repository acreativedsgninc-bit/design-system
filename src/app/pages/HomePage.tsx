import { Link } from "react-router";
import {
  Search,
  Moon,
  Sun,
  Grid,
  Newspaper,
  ArrowRight,
  Palette,
  Type,
  Accessibility,
  Shield,
} from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { useState, useEffect, useRef } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import heroImage from "figma:asset/8c2e166dd7793dbaed8467899c7858cd5bc1cc23.png";
import designSystemImage from "figma:asset/8383c2ce47142e60728179d05911b9dde6b37218.png";

export function HomePage() {
  const { isDarkMode, toggleTheme } = useTheme();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isImageVisible, setIsImageVisible] = useState(true);
  const [areCardsVisible, setAreCardsVisible] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsImageVisible(entry.isIntersecting);
        });
      },
      {
        threshold: 0.1,
        rootMargin: "-100px 0px -100px 0px",
      },
    );

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => {
      if (imageRef.current) {
        observer.unobserve(imageRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAreCardsVisible(true);
          } else {
            setAreCardsVisible(false);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px",
      },
    );

    if (cardsRef.current) {
      observer.observe(cardsRef.current);
    }

    return () => {
      if (cardsRef.current) {
        observer.unobserve(cardsRef.current);
      }
    };
  }, []);

  return (
    <div
      className={`flex flex-col h-screen ${isDarkMode ? "bg-[#1a1a1a]" : "bg-white"}`}
    >
      {/* Top Header - Full Width */}
      <header
        className={`h-[64px] border-b ${isDarkMode ? "border-[#2d2d2d]" : "border-[#e5e5e5]"} flex items-center justify-between px-8`}
      >
        <div className="flex items-center gap-6">
          {/* Logo */}
          <Link
            to="/home"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <svg
              width="34"
              height="34"
              viewBox="0 0 104 104"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M63.7151 35.7588L67.0423 24.5602L70.4502 35.7588H63.7151ZM80.3093 45.5405L71.5735 19.1134C71.3799 18.5292 71.1572 18.1484 70.9087 17.9677C70.6602 17.7902 70.2568 17.6967 69.705 17.6967H64.8804C64.3253 17.6967 63.9155 17.7967 63.6509 17.9903C63.3895 18.1807 63.1732 18.5583 63.0087 19.1134L54.1919 45.5405C54.079 45.6792 54.0241 45.9536 54.0241 46.3699C54.0241 47.0088 54.4146 47.3251 55.1892 47.3251H58.8068C59.1424 47.3251 59.4103 47.3122 59.6168 47.2863C59.8266 47.2573 59.9912 47.1863 60.1171 47.0766C60.2429 46.9668 60.3526 46.799 60.4494 46.5796C60.5462 46.3537 60.6495 46.0632 60.7625 45.705L62.134 41.0836H72.0735L73.487 45.6211C73.6 46.0083 73.7097 46.3149 73.8194 46.5376C73.9292 46.7571 74.055 46.9313 74.1938 47.0572C74.3326 47.1798 74.4971 47.2573 74.694 47.2863C74.8844 47.3121 75.1361 47.3251 75.4427 47.3251H79.3089C80.0834 47.3251 80.4739 47.0088 80.4739 46.3699C80.4739 46.1762 80.4673 46.0439 80.4546 45.9761C80.4384 45.9052 80.39 45.7599 80.3093 45.5405ZM76.0204 56.1772H73.2321C72.5125 56.1772 72.0349 56.2837 71.7993 56.4903C71.5637 56.7 71.4475 57.1228 71.4475 57.7586V73.4456L63.2117 57.7165C62.8793 57.0517 62.5534 56.6289 62.2339 56.4481C61.9144 56.2674 61.3528 56.177 60.5492 56.177H57.9707C57.2511 56.177 56.7703 56.2835 56.5346 56.4901C56.3023 56.6998 56.1829 57.1226 56.1829 57.7584V84.2243C56.1829 84.8665 56.2926 85.2861 56.5153 85.4959C56.738 85.7024 57.2091 85.8057 57.9287 85.8057H60.759C61.4787 85.8057 61.9563 85.7024 62.1919 85.4959C62.4275 85.2861 62.5436 84.8665 62.5436 84.2243V68.4951L70.7794 84.2665C71.1118 84.9345 71.4378 85.3572 71.7573 85.5348C72.0768 85.7187 72.6383 85.8059 73.4419 85.8059H76.0204C76.7401 85.8059 77.2177 85.7026 77.4533 85.4961C77.6889 85.2863 77.8083 84.8667 77.8083 84.2245V57.7586C77.8083 57.1229 77.6889 56.7001 77.4533 56.4903C77.2177 56.2837 76.7401 56.1772 76.0204 56.1772ZM89.8329 53.673L97.0134 60.8502V97.0111H6.49141V60.8477L13.6622 53.6737C14.724 52.6119 14.724 50.8919 13.6622 49.8334L6.49141 42.6594V6.49276H97.0134V42.6536L89.8329 49.8309C88.7711 50.8926 88.7711 52.6113 89.8329 53.673ZM103.5 0.00644514H0.00736587V45.7738L5.98737 51.7538L0.00736587 57.7338V103.499H103.5V57.7338L97.52 51.7538L103.5 45.7738V0.00644514ZM46.0177 79.6463H34.3292L46.6373 62.3391C46.8309 62.0616 46.9568 61.8389 47.0149 61.6711C47.0697 61.5065 47.0956 61.3129 47.0956 61.0902V57.7598C47.0956 57.1241 46.9794 56.7013 46.7438 56.4915C46.505 56.2849 46.0242 56.1785 45.3013 56.1785H27.529C26.8868 56.1785 26.4706 56.2979 26.2769 56.5302C26.0801 56.769 25.9832 57.2595 25.9832 58.0115V60.5061C25.9832 61.2548 26.0801 61.7485 26.2769 61.9841C26.4705 62.2197 26.8868 62.3392 27.529 62.3392H38.4979L26.3575 79.6463C26.051 80.0368 25.8961 80.4273 25.8961 80.8114V84.2257C25.8961 84.8679 26.0155 85.2875 26.2543 85.4972C26.4866 85.7038 26.9675 85.807 27.6936 85.807H46.0177C46.6599 85.807 47.0762 85.6909 47.2731 85.4553C47.4667 85.2197 47.5636 84.7291 47.5636 83.9772V81.4794C47.5636 80.7307 47.4667 80.2401 47.2731 80.0045C47.0762 79.7657 46.6599 79.6463 46.0177 79.6463ZM40.5768 35.5081C40.5768 36.6473 40.5025 37.5992 40.3476 38.3609C40.196 39.1225 39.9475 39.7422 39.5989 40.2133C39.2536 40.6813 38.7986 41.0136 38.2273 41.2105C37.6594 41.4041 36.959 41.5009 36.1296 41.5009H32.7185V23.5221H36.1296C37.7077 23.5221 38.8437 23.99 39.5375 24.9162C40.2314 25.8457 40.5767 27.3818 40.5767 29.5182L40.5768 35.5081ZM46.5244 23.4834C45.553 21.5116 44.2299 20.0562 42.555 19.1138C40.8736 18.1682 38.7631 17.6971 36.2104 17.6971H27.6877C26.9649 17.6971 26.4872 17.8036 26.2516 18.0101C26.016 18.2199 25.8966 18.6426 25.8966 19.2784V45.7476C25.8966 46.3866 26.016 46.8061 26.2516 47.016C26.4872 47.2225 26.9648 47.3258 27.6877 47.3258H37.2497C41.771 47.3258 44.8625 45.3992 46.5249 41.5427C46.9122 40.6552 47.1833 39.7613 47.3349 38.8577C47.4898 37.9573 47.5641 36.8116 47.5641 35.4271V29.8086C47.5641 28.2273 47.4898 26.9784 47.3349 26.0618C47.1833 25.1453 46.9117 24.287 46.5244 23.4834Z"
                fill={isDarkMode ? "#ffffff" : "#080E12"}
              />
            </svg>
            <span
              className={`font-['IBM_Plex_Mono:Bold',sans-serif] text-[16px] font-bold ${isDarkMode ? "text-white" : "text-[#1a1a1a]"}`}
            >
              DAZN Design System
            </span>
          </Link>
        </div>

        <div className="flex items-start gap-4">
          <Link
            to="/get-started"
            className={`flex items-center gap-2 px-[20px] py-[4px] rounded-[4px] cursor-pointer transition-colors ${
              isDarkMode
                ? "hover:bg-[#2d2d2d]"
                : "hover:bg-[#f5f5f5]"
            }`}
          >
            <Grid
              size={16}
              className={
                isDarkMode ? "text-white" : "text-[#1a1a1a]"
              }
            />
            <span
              className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[16px] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"}`}
            >
              Design system
            </span>
          </Link>
          <Link
            to="/news"
            className={`flex items-center gap-2 px-[20px] py-[4px] rounded-[4px] cursor-pointer transition-colors ${
              isDarkMode
                ? "hover:bg-[#2d2d2d]"
                : "hover:bg-[#f5f5f5]"
            }`}
          >
            <Newspaper
              size={16}
              className={
                isDarkMode ? "text-white" : "text-[#1a1a1a]"
              }
            />
            <span
              className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[16px] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"}`}
            >
              News
            </span>
          </Link>

          <button
            onClick={() => setIsSearchOpen(true)}
            className={`flex items-center gap-2 px-[20px] py-[4px] rounded-[4px] cursor-pointer transition-colors ${
              isDarkMode
                ? "hover:bg-[#2d2d2d]"
                : "hover:bg-[#f5f5f5]"
            }`}
          >
            <Search
              size={16}
              className={
                isDarkMode ? "text-white" : "text-[#1a1a1a]"
              }
            />
            <span
              className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[16px] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"}`}
            >
              Search
            </span>
          </button>

          <button
            onClick={toggleTheme}
            className={`flex items-center gap-2 px-[20px] py-[4px] rounded-[4px] cursor-pointer transition-colors ${
              isDarkMode
                ? "hover:bg-[#2d2d2d]"
                : "hover:bg-[#f5f5f5]"
            }`}
          >
            {isDarkMode ? (
              <Sun size={16} className="text-white" />
            ) : (
              <Moon size={16} className="text-[#1a1a1a]" />
            )}
            <span
              className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[16px] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"}`}
            >
              Theme
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="w-full px-8 py-16">
          {/* Hero Section */}
          <div className="text-center mb-24">
            <h1
              className={`text-[72px] font-['IBM_Plex_Mono:Bold',sans-serif] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-6 leading-tight`}
            >
              DAZN Design System
            </h1>
            <p
              className={`text-[24px] font-['IBM_Plex_Mono:Regular',sans-serif] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#404040]"} mb-12 max-w-[800px] mx-auto`}
            >
              A comprehensive design system for building
              consistent, accessible, and beautiful user
              experiences across all DAZN platforms.
            </p>

            <div className="flex items-center justify-center gap-4">
              <Link
                to="/get-started"
                className="px-8 py-4 bg-[#080E12] text-white rounded-[4px] font-['IBM_Plex_Mono:Medium',sans-serif] text-[16px] hover:bg-[#1a1a1a] transition-colors"
              >
                Get Started
              </Link>
              <Link
                to="/news"
                className={`px-8 py-4 ${isDarkMode ? "bg-[#2d2d2d] text-white hover:bg-[#404040]" : "bg-[#f5f5f5] text-[#1a1a1a] hover:bg-[#e5e5e5]"} rounded-[4px] font-['IBM_Plex_Mono:Medium',sans-serif] text-[16px] transition-colors`}
              >
                What's New
              </Link>
            </div>
          </div>

          {/* Section 1: A unified design language */}
          <section className="text-center w-full px-8 py-16">
            <div className="text-center">
              <h2
                className={`text-[48px] font-['IBM_Plex_Mono:Bold',sans-serif] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-6 leading-tight`}
              >
                A unified design language
              </h2>
              <p
                className={`text-[18px] font-['IBM_Plex_Mono:Regular',sans-serif] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#404040]"} text-center`}
              >
                Across all platforms, every experience feels
                cohesive and familiar, empowering teams through
                one unified design language.
              </p>
              <Link
                to="/get-started"
                className={`inline-flex items-center gap-2 font-['IBM_Plex_Mono:Medium',sans-serif] text-[16px] ${isDarkMode ? "text-white hover:text-[#b3b3b3]" : "text-[#1a1a1a] hover:text-[#404040]"} transition-colors`}
              >
                About the design system
                <ArrowRight size={16} />
              </Link>
            </div>
            <div
              ref={imageRef}
              className={`w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] transition-all duration-700 ${
                isImageVisible ? "opacity-100" : "opacity-30"
              }`}
            >
              <img
                src={heroImage}
                alt="DAZN unified design language"
                className="w-full h-auto object-cover block"
              />
            </div>
          </section>

          {/* Section 2: Discover the system */}
          <section className="mb-32 w-full">
            <div className="text-center mb-12">
              <h2
                className={`text-[48px] font-['IBM_Plex_Mono:Bold',sans-serif] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-4 leading-tight`}
              >
                Discover the system powering our designs
              </h2>
            </div>

            <div
              ref={cardsRef}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 w-full"
            >
              {/* Color Card */}
              <Link
                to="/color"
                className={`p-6 rounded-lg border-3 ${isDarkMode ? "border-[#2d2d2d] bg-[#2d2d2d] hover:border-[#232323]" : "border-[#f5f5f5] bg-[#f5f5f5] hover:border-[#d9d9d9]"} transition-all duration-700 group ${
                  areCardsVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                } delay-[0ms]`}
              >
                <div
                  className={`w-16 h-16 rounded-lg flex items-center justify-center mb-4 ${isDarkMode ? "bg-white" : "bg-[#1a1a1a]"}`}
                >
                  <Palette
                    size={31}
                    className={
                      isDarkMode
                        ? "text-[#1a1a1a]"
                        : "text-white"
                    }
                  />
                </div>
                <h3
                  className={`font-['IBM_Plex_Mono:Bold',sans-serif] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-2 text-[32px]`}
                >
                  Color
                </h3>
                <p
                  className={`font-['IBM_Plex_Mono:Regular',sans-serif] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#808080]"} leading-relaxed text-[20px]`}
                >
                  Comprehensive color palette with semantic
                  tokens
                </p>
              </Link>

              {/* Typography Card */}
              <Link
                to="/typography"
                className={`p-6 rounded-lg border-3 ${isDarkMode ? "border-[#2d2d2d] bg-[#2d2d2d] hover:border-[#232323]" : "border-[#f5f5f5] bg-[#f5f5f5] hover:border-[#d9d9d9]"} transition-all duration-700 group ${
                  areCardsVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                } delay-[150ms]`}
              >
                <div
                  className={`w-16 h-16 rounded-lg flex items-center justify-center mb-4 ${isDarkMode ? "bg-white" : "bg-[#1a1a1a]"}`}
                >
                  <Type
                    size={31}
                    className={
                      isDarkMode
                        ? "text-[#1a1a1a]"
                        : "text-white"
                    }
                  />
                </div>
                <h3
                  className={`font-['IBM_Plex_Mono:Bold',sans-serif] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-2 text-[32px]`}
                >
                  Typography
                </h3>
                <p
                  className={`font-['IBM_Plex_Mono:Regular',sans-serif] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#808080]"} leading-relaxed text-[20px]`}
                >
                  Type scales and font guidelines
                </p>
              </Link>

              {/* Accessibility Card */}
              <Link
                to="/accessibility"
                className={`p-6 rounded-lg border-3 ${isDarkMode ? "border-[#2d2d2d] bg-[#2d2d2d] hover:border-[#232323]" : "border-[#f5f5f5] bg-[#f5f5f5] hover:border-[#d9d9d9]"} transition-all duration-700 group ${
                  areCardsVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                } delay-[300ms]`}
              >
                <div
                  className={`w-16 h-16 rounded-lg flex items-center justify-center mb-4 ${isDarkMode ? "bg-white" : "bg-[#1a1a1a]"}`}
                >
                  <Accessibility
                    size={31}
                    className={
                      isDarkMode
                        ? "text-[#1a1a1a]"
                        : "text-white"
                    }
                  />
                </div>
                <h3
                  className={`font-['IBM_Plex_Mono:Bold',sans-serif] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-2 text-[32px]`}
                >
                  Accessibility
                </h3>
                <p
                  className={`font-['IBM_Plex_Mono:Regular',sans-serif] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#808080]"} leading-relaxed text-[20px]`}
                >
                  Inclusive design standards
                </p>
              </Link>

              {/* Tokens Card */}
              <Link
                to="/tokens"
                className={`p-6 rounded-lg border-3 ${isDarkMode ? "border-[#2d2d2d] bg-[#2d2d2d] hover:border-[#232323]" : "border-[#f5f5f5] bg-[#f5f5f5] hover:border-[#d9d9d9]"} transition-all duration-700 group ${
                  areCardsVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                } delay-[450ms]`}
              >
                <div
                  className={`w-16 h-16 rounded-lg flex items-center justify-center mb-4 ${isDarkMode ? "bg-white" : "bg-[#1a1a1a]"}`}
                >
                  <Shield
                    size={31}
                    className={
                      isDarkMode
                        ? "text-[#1a1a1a]"
                        : "text-white"
                    }
                  />
                </div>
                <h3
                  className={`font-['IBM_Plex_Mono:Bold',sans-serif] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-2 text-[32px]`}
                >
                  Tokens
                </h3>
                <p
                  className={`font-['IBM_Plex_Mono:Regular',sans-serif] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#808080]"} leading-relaxed text-[20px]`}
                >
                  Visual design atoms and values
                </p>
              </Link>
            </div>
          </section>

          {/* Section 3: Learn how we build experiences */}
          <section className="mb-32">
            <div className="text-center mb-12">
              <h2
                className={`text-[48px] font-['IBM_Plex_Mono:Bold',sans-serif] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-4 leading-tight`}
              >
                Learn how we build sports experiences
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Blog Post 1 */}
              <article
                className={`rounded-lg border ${isDarkMode ? "border-[#2d2d2d] bg-[#1a1a1a]" : "border-[#e5e5e5] bg-white"} overflow-hidden hover:shadow-lg transition-shadow`}
              >
                <div
                  className={`h-72 ${isDarkMode ? "bg-[#2d2d2d]" : "bg-[#f5f5f5]"} overflow-hidden`}
                >
                  <img
                    src={designSystemImage}
                    alt="Design system showcase"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span
                    className={`inline-block px-3 py-1 rounded text-[12px] font-['IBM_Plex_Mono:Medium',sans-serif] mb-3 ${isDarkMode ? "bg-[#2d2d2d] text-[#b3b3b3]" : "bg-[#f5f5f5] text-[#808080]"}`}
                  >
                    Design system
                  </span>
                  <h3
                    className={`font-['IBM_Plex_Mono:Bold',sans-serif] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-2 text-[32px]`}
                  >
                    Building for live sports
                  </h3>
                  <p
                    className={`font-['IBM_Plex_Mono:Regular',sans-serif] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#808080]"} leading-relaxed text-[20px]`}
                  >
                    How we design real-time experiences for
                    millions of sports fans worldwide.
                  </p>
                </div>
              </article>

              {/* Blog Post 2 */}
              <article
                className={`rounded-lg border ${isDarkMode ? "border-[#2d2d2d] bg-[#1a1a1a]" : "border-[#e5e5e5] bg-white"} overflow-hidden hover:shadow-lg transition-shadow`}
              >
                <div
                  className={`h-72 ${isDarkMode ? "bg-[#2d2d2d]" : "bg-[#f5f5f5]"} overflow-hidden`}
                >
                  <ImageWithFallback
                    src="https://raw.githubusercontent.com/acreativedsgninc-bit/images/1f0f6b3f48757a79690322cf2b282a0edefe6ce6/96f8af2b-8a60-42d0-b240-31da795c2a58.png"
                    alt="Accessibility"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span
                    className={`inline-block px-3 py-1 rounded text-[12px] font-['IBM_Plex_Mono:Medium',sans-serif] mb-3 ${isDarkMode ? "bg-[#2d2d2d] text-[#b3b3b3]" : "bg-[#f5f5f5] text-[#808080]"}`}
                  >
                    Components
                  </span>
                  <h3
                    className={`font-['IBM_Plex_Mono:Bold',sans-serif] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-2 text-[32px]`}
                  >
                    Scalable component library
                  </h3>
                  <p
                    className={`font-['IBM_Plex_Mono:Regular',sans-serif] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#808080]"} leading-relaxed text-[20px]`}
                  >
                    Creating flexible components that work
                    across web, mobile, and TV platforms.
                  </p>
                </div>
              </article>

              {/* Blog Post 3 */}
              <article
                className={`rounded-lg border ${isDarkMode ? "border-[#2d2d2d] bg-[#1a1a1a]" : "border-[#e5e5e5] bg-white"} overflow-hidden hover:shadow-lg transition-shadow`}
              >
                <div
                  className={`h-72 ${isDarkMode ? "bg-[#2d2d2d]" : "bg-[#f5f5f5]"} overflow-hidden`}
                >
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1611532736597-de2d4265fba3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0eXBvZ3JhcGh5JTIwZGVzaWduJTIwZ3JpZHxlbnwxfHx8fDE3NzQ1NTg1MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Accessibility"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span
                    className={`inline-block px-3 py-1 rounded text-[12px] font-['IBM_Plex_Mono:Medium',sans-serif] mb-3 ${isDarkMode ? "bg-[#2d2d2d] text-[#b3b3b3]" : "bg-[#f5f5f5] text-[#808080]"}`}
                  >
                    Accessibility
                  </span>
                  <h3
                    className={`font-['IBM_Plex_Mono:Bold',sans-serif] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-2 text-[32px]`}
                  >
                    Inclusive by design
                  </h3>
                  <p
                    className={`font-['IBM_Plex_Mono:Regular',sans-serif] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#808080]"} leading-relaxed text-[20px]`}
                  >
                    Ensuring our sports streaming platform is
                    accessible to everyone, everywhere.
                  </p>
                </div>
              </article>
            </div>
          </section>

          {/* Section 4: Follow our journey */}
          <section className="mb-16">
            <div className="text-center mb-12">
              <h2
                className={`text-[48px] font-['IBM_Plex_Mono:Bold',sans-serif] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-4 leading-tight`}
              >
                Follow our journey
              </h2>
              <p
                className={`text-[18px] font-['IBM_Plex_Mono:Regular',sans-serif] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#808080]"}`}
              >
                Stay connected with the DAZN design team
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {/* Image Grid */}
              {[
                "https://images.unsplash.com/photo-1773949092693-280b7eadab63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjB0ZWFtJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzc0NDYxODM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
                "https://images.unsplash.com/photo-1589186161289-9eb8898086df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBicm9hZGNhc3QlMjBzdHVkaW8lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NDU1ODUxMnww&ixlib=rb-4.1.0&q=80&w=1080",
                "https://images.unsplash.com/photo-1742440711413-da7afb0f4930?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjB0ZWFtJTIwY29sbGFib3JhdGlvbiUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzQ1NTg1MTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
                "https://images.unsplash.com/photo-1615986200762-a1ed9610d3b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBzdHJlYW1pbmclMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzc0NTU4NTEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
                "https://images.unsplash.com/photo-1711610378090-779a7881a789?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBzeXN0ZW0lMjBjb21wb25lbnRzJTIwY29sb3JmdWx8ZW58MXx8fHwxNzc0NTU4NTExfDA&ixlib=rb-4.1.0&q=80&w=1080",
                "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0eXBvZ3JhcGh5JTIwZGVzaWduJTIwZ3JpZHxlbnwxfHx8fDE3NzQ1NTg1MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
              ].map((img, idx) => (
                <div
                  key={idx}
                  className={`aspect-square rounded-lg overflow-hidden ${isDarkMode ? "bg-[#2d2d2d]" : "bg-[#f5f5f5]"}`}
                >
                  <ImageWithFallback
                    src={img}
                    alt={`DAZN Design team ${idx + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <a
                href="#"
                className={`inline-flex items-center gap-2 font-['IBM_Plex_Mono:Medium',sans-serif] text-[16px] ${isDarkMode ? "text-white hover:text-[#b3b3b3]" : "text-[#1a1a1a] hover:text-[#404040]"} transition-colors`}
              >
                Follow DAZN Design on social media
                <ArrowRight size={16} />
              </a>
            </div>
          </section>
        </div>
      </main>

      {/* Search Modal */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 bg-black/50 flex items-start justify-center pt-24 z-50"
          onClick={() => setIsSearchOpen(false)}
        >
          <div
            className={`w-full max-w-[600px] mx-4 rounded-lg shadow-2xl ${isDarkMode ? "bg-[#1a1a1a]" : "bg-white"}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`flex items-center gap-4 p-4 border-b ${isDarkMode ? "border-[#2d2d2d]" : "border-[#e5e5e5]"}`}
            >
              <Search
                size={20}
                className={
                  isDarkMode
                    ? "text-[#b3b3b3]"
                    : "text-[#808080]"
                }
              />
              <input
                type="text"
                placeholder="Search documentation..."
                className={`flex-1 bg-transparent outline-none font-['IBM_Plex_Mono:Regular',sans-serif] text-[16px] ${isDarkMode ? "text-white placeholder-[#808080]" : "text-[#1a1a1a] placeholder-[#b3b3b3]"}`}
                autoFocus
              />
              <button
                onClick={() => setIsSearchOpen(false)}
                className={`px-3 py-1 rounded text-[12px] font-['IBM_Plex_Mono:Regular',sans-serif] ${isDarkMode ? "bg-[#2d2d2d] text-[#b3b3b3]" : "bg-[#f5f5f5] text-[#808080]"}`}
              >
                ESC
              </button>
            </div>
            <div className="p-4">
              <p
                className={`text-[14px] font-['IBM_Plex_Mono:Regular',sans-serif] ${isDarkMode ? "text-[#808080]" : "text-[#b3b3b3]"}`}
              >
                Start typing to search...
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}