import React from "react";
import styles from "./style.module.scss";
import Header from "../../layout/Header";
import SideBar from "../../layout/SideBar";
import Chart from "../../components/Chart";

const Home = () => {
  return (
    <>
      <Header />
      <div className={styles.chart}>
        <SideBar />
        <Chart />
      </div>
    </>
  );
};

export default Home;