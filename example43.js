function sumTo(n) {
  if (n >= 15) {
    return 0;
  }
  sumTo(n + 2);
  console.log(n);
}
sumTo(7);
