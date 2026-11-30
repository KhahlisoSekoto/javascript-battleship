# Battleship Game

A classic two-player strategy game built for the web where you play against a computer opponent to find and sink each other's hidden fleet of ships.

**Live Demo:** https://khahlisosekoto.github.io/javascript-battleship/

---

## How to Play

1. **Arrange Your Fleet:** Your 5 ships are placed randomly on your grid at the start of each game. Click **Randomize Fleet** to shuffle their positions until you like your setup.
2. **Take Your Turn:** Click any square on the **Enemy Waters** grid to fire a shot.
   * **Red square:** You hit an enemy ship!
   * **Dark red square with `✕`:** You sank the entire ship.
   * **Blue square:** You missed.
3. **Outsmart the Computer:** After each shot, the computer fires back. Once the computer hits one of your ships, it searches nearby squares to try to sink it.
4. **Win the Match:** The first player to sink all 5 enemy ships wins. Click **New Game** anytime to play again.

---

## What Makes This Project Special

* **Built With Quality Checks First (Test-Driven Development):** Before building the visual screen, every rule of the game—such as preventing ships from overlapping, stopping duplicate shots, and checking who won—was verified using 15 automated tests.
* **Smart Computer Opponent:** Instead of guessing blindly, the computer remembers where it landed a hit and targets neighboring squares next, making the game feel like playing against a real person.
* **Clean Separation of Logic and Design:** The game rules run completely independently from the buttons and colors on the screen, making the code easy to read, test, and update.

---

## Tools Used

* **HTML & CSS:** Page layout, responsive grid boards, and visual hit/miss indicators.
* **JavaScript (ES6 Modules & Classes):** Game rules, turn management, and smart computer opponent.
* **Jest & Babel:** Automated testing to ensure every rule works without bugs.

---

## Running Locally

If you want to run this project on your own computer:

1. Download or clone this repository:
   ```bash
   git clone https://github.com/KhahlisoSekoto/javascript-battleship.git
   ```
2. Open the project folder and install the testing tools:
   ```bash
   cd javascript-battleship
   npm install
   ```
3. Run the automated tests:
   ```bash
   npm test
   ```
4. Open `index.html` in your browser (or use VS Code's **Live Server** extension) to play.
