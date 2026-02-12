import figlet from "figlet";

async function doStuff() {
  const text = await figlet.text("RAFA PIKA");
  console.log(text);
}

doStuff();

figlet.text(
    "DUDI!",
    {
      font: "Ghost",
      horizontalLayout: "default",
      verticalLayout: "default",
      width: 80,
      whitespaceBreak: true,
    },
    function (err, data) {
      if (err) {
        console.log("Something went wrong...");
        console.dir(err);
        return;
      }
      console.log(data);
    }
  );

  try {
    console.log(
      await figlet.text("Boo!", {
        font: "Ghost",
        horizontalLayout: "default",
        verticalLayout: "default",
        width: 80,
        whitespaceBreak: true,
      })
    );
  } catch (err) {
    console.log("Something went wrong...");
    console.dir(err);
  }