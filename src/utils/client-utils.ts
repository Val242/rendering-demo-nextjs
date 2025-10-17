//import "client-only"

export const clientSideFunction = () => {
  console.log(
    `use windows object,
        use localStorage`
  );
  return "client result";
};

//"server only" makes server code to only run on server components