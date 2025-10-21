let str = "sadhwika";
const dict = new Map();

const input = "entertainment";
const count = new Map();

for (let ch of input) {
  if (count.has(ch)) {
    count.set(ch, count.get(ch) + 1);
  } else {
    count.set(ch, 1);
  }
}

console.log(count);
