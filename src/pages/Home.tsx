import gameIcon from '../assets/Game_icon.webp'

export default function Home() {
  return (
    <>
      <h1>Home</h1>
      <div className="textContainer">
        <div className="paragraphdiv">
          <p>The Chosen One is a Roblox sandbox game made by TomazDev where the player with the most time in the server gets admin powers, allowing the admin (The Chosen One) to create builds and contraptions with the B-kit command.</p>
          <p>The Chosen One can also share admin powers with the "Enlighten" command, which gives the target The Arkenstone, granting admin powers while it's held.</p>
          <p>Throughout its history, players have always looked for other ways to get admin, due to the severe lack of updates and TomazDev's inactivity. This led to multiple groups and clans fighting to dominate TCO using exploits, glitches and other controversial methods. Servers turned into a constant war between clans, and some players became infamous along the way.</p>
        </div>
        <img src={gameIcon} alt="The Chosen One game icon" />
      </div>
    </>
  )
}