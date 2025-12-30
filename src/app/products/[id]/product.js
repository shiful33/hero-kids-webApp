import { ObjectId } from "mongodb";
import { dbConnect, collections } from "../../../lib/dbConnect";

export async function getProductById(id) {
  try {
    const collection = await dbConnect(collections.PRODUCTS);
    
    if (!id || id.length !== 24) return null;

    const query = { _id: new ObjectId(id) };
    const result = await collection.findOne(query);

    if (!result) return null;

    return JSON.parse(JSON.stringify(result));
  } catch (error) {
    console.error("Database Error:", error);
    return null;
  }
}