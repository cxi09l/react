
## Input

```javascript
function Component({values}) {
  try {
    const value = values?.at(-1);
    return <span>{value ?? 'empty'}</span>;
  } catch {
    return <span>error</span>;
  }
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{values: ['first', 'last']}],
  sequentialRenders: [
    {values: ['first', 'last']},
    {values: null},
    {values: []},
    {values: {}},
  ],
};

```


## Error

```
Found 1 error:

Invariant: Expected optional value to resolve to call or member expression, got Discriminant(17)
```
          
      