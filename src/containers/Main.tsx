import React, {useEffect, useState, Suspense} from "react";
import {Helmet} from "react-helmet-async";
import Header from "../components/header/Header";
import Greeting from "./greeting/Greeting";
import Skills from "./skills/Skills";
import StackProgress from "./skillProgress/skillProgress";
import Education from "./education/Education";
import Profile from "./profile/Profile";
import Footer from "../components/footer/Footer";
import ScrollToTopButton from "./topbutton/Top";
import SplashScreen from "./splashScreen/SplashScreen";

const WorkExperience = React.lazy(() => import("./workExperience/WorkExperience"));
const Projects = React.lazy(() => import("./projects/Projects"));
const StartupProject = React.lazy(() => import("./StartupProjects/StartupProject"));
const Achievement = React.lazy(() => import("./achievement/Achievement"));

import {splashScreen, greeting} from "../portfolio";
import {StyleProvider} from "../contexts/StyleContext";
import {useLocalStorage} from "../hooks/useLocalStorage";
import "./Main.scss";

const Main = () => {
  const darkPref = window.matchMedia("(prefers-color-scheme: dark)");
  const [isDark, setIsDark] = useLocalStorage("isDark", darkPref.matches);
  const [isShowingSplashAnimation, setIsShowingSplashAnimation] =
    useState(true);

  useEffect(() => {
    if (splashScreen.enabled) {
      const splashTimer = setTimeout(
        () => setIsShowingSplashAnimation(false),
        splashScreen.duration
      );
      return () => {
        clearTimeout(splashTimer);
      };
    }
  }, []);

  const changeTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className={isDark ? "dark-mode" : null}>
      <Helmet>
        <title>{greeting.username} | Portfolio</title>
        <meta name="description" content={greeting.title + " - " + greeting.subTitle} />
        <meta property="og:title" content={`${greeting.username} | Portfolio`} />
        <meta property="og:description" content={greeting.title + " - " + greeting.subTitle} />
      </Helmet>
      <StyleProvider value={{isDark: isDark, changeTheme: changeTheme}}>
        {isShowingSplashAnimation && splashScreen.enabled ? (
          <SplashScreen />
        ) : (
          <>
            <Header />
            <Greeting />
            <Skills />
            <StackProgress />
            <Education />
            <Suspense fallback={<div className="loading">Loading...</div>}>
              <WorkExperience />
              <Projects />
              <StartupProject />
              <Achievement />

            </Suspense>
            <Profile />
            <Footer />
            <ScrollToTopButton />
          </>
        )}
      </StyleProvider>
    </div>
  );
};

export default Main;
