function minIgnoreUndefined(a, b)
{
  if(!a) return b;
  if(!b) return a;
  return Math.min(a, b);
}

function minNumberOfCoinsForChange(n, denoms) {
  // Write your code here.
  const memo = {};
  memo[0] = 0;

  for(let i = 1; i <= n; i++){
    for(const coin of denoms){
      let subproblem = i - coin;
      if(subproblem < 0) continue;
      memo[i] = minIgnoreUndefined(memo[i], memo[subproblem] ?? -2 + 1);
    }
  }

  return memo[n];
}

console.log(minNumberOfCoinsForChange(7, [2, 4]));