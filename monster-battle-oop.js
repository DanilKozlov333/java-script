class Character {
    #health; 

    constructor(name, health, attackPower) {
        this.name = name;
        this.#health = health;
        this.attackPower = attackPower;
    }

    getHealth() {
        return this.#health;
    }


    attack(target) {
        console.log(`${this.name} атакує ${target.name}!`);
        target.takeDamage(this.attackPower);
    }

    takeDamage(damage) {
        this.#health -= damage;
        if (this.#health < 0) {
        this.#health = 0;
        }
        console.log(`Здоров'я ${this.name}: ${this.#health} HP`);
    }

    showStatus() {
        console.log(`${this.name}: ${this.#health} HP`);
    }

    isAlive() {
        return this.#health > 0;
    }
}

class Player extends Character {
    constructor(name) {
        super(name, 100, 20); // здоров'я 100, сила атаки 20

        this.inventory = ["меч", "щит", "зілля"];
    }

    showStatus() {
        console.log(`Гравець: ${this.name}`);
        console.log(`Здоров'я: ${this.getHealth()} HP`);
        console.log(`Інвентар: ${this.inventory.join(", ")}`);
    }
}

class Monster extends Character {
    constructor(name) {
        super(name, 80, 15); // здоров'я 80, сила атаки 15
    }

    showStatus() {
        console.log(`Монстр: ${this.name}`);
        console.log(`Здоров'я: ${this.getHealth()} HP`);
    }
}

const player = new Player("Герой");
const monster = new Monster("Гоблін");

console.log("Гра «Битва з монстром» (ООП)");
console.log("-----------------------------");
player.showStatus();
console.log("");
monster.showStatus();
console.log("-----------------------------");

let round = 1;

while (player.isAlive() && monster.isAlive()) {
    console.log(`=== Раунд ${round} ===`);

    player.attack(monster);

    if (!monster.isAlive()) {
        break;
    }

    monster.attack(player);

    round++;
    console.log("");
}

console.log("-----------------------------");
if (player.isAlive()) {
    console.log("Перемога!");
    console.log(`${player.name} переміг монстра!`);
} else {
    console.log("Поразка...");
    console.log(`${monster.name} переміг героя...`);
}
