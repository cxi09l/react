
## Input

```javascript
function Component({response}) {
  try {
    const value = response?.['message'];
    return <span>{value ?? 'empty'}</span>;
  } catch {
    return <span>error</span>;
  }
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{response: {message: 'found'}}],
  sequentialRenders: [
    {response: {message: 'found'}},
    {response: null},
    {response: undefined},
    {
      response: {
        get message() {
          throw new Error('unexpected');
        },
      },
    },
  ],
};

```


## Error

```
Found 1 error:

Invariant: Expected optional value to resolve to call or member expression, got Discriminant(17)
```
          
      