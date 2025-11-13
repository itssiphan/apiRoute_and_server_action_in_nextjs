"use server"
import fs from "fs/promises"

const submitAction = async (e) => {
  console.log(e.get("name"), e.get("address"))
  await fs.appendFile("data.txt", `Name is ${e.get("name")} and address is ${e.get("address")}\n`)
};

export default submitAction;