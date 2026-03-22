import Image from "next/image";
import Header from "./header";
import Intro from "./intro";
import Teams from "./teams";
import Players from "./players";
import PlayerAuction from "./playerauction";
import Matches from "./matches";
import PointsTable from "./pointstable";

export default function Home() {
  return (
    <div>
        <Header />  
        <Intro/> 
        <Teams/> 
        <PlayerAuction/>
        <Matches/>
        <PointsTable/>
        {/* <Players/> */}
    </div>
  );
}
