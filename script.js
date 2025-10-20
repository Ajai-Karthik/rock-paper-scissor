
let comp = ['r', 'p', 's'];
let computer=0;
let player=0;
for (let i = 5; i > 0; i--) {
let c= Math.floor(Math.random() * comp.length);
let a= comp[c];
let b = prompt("Enter r for rock, p for paper, s for scissors:").toLowerCase();
if (b == null || b == "" || (b!="r" && b!="p" && b!="s") || b.length>1) {
    alert("Invalid input, try again");
    i=i+1;
    continue;
}
if (a == b) {
    alert(`It's a tie because both chose ${a} still ${i-1} rounds left`);
}
else if (a=="r" && b=="s" || a=="p" && b=="r" || a=="s" && b=="p") {
    alert(`Computer gets a point because computer chose ${a} which beats ${b} still ${i-1} rounds left`);
    computer=computer+1;
}
else if (b=="r" && a=="s" || b=="p" && a=="r" || b=="s" && a=="p") {
    alert(`you get a point because you chose ${b} which beats ${a} still ${i-1} rounds left`);
    player=player+1;
}
}
if (computer>player) {
    alert("Computer wins");
}
else if (player>computer) {
    alert("you win");
}
else {
    alert("It's a tie");
}


