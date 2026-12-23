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
