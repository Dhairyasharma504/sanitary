const data = [
  {
    source: '/deals',
    destination: '/create-booking',
  },
];

module.exports = async () => {
  const redirects = data.map((redirect) => {
    if (!redirect) return null;
    return {
      source: `${redirect?.source}`,
      destination: `${redirect?.destination}`,
      permanent: true,
    };
  });
  return redirects;
};
