import { shardClient } from "./db/db";
import crypto from 'crypto'

const TOTAL_SHARDS = shardClient.length;

function hashstring(str:string):number{
    const hash= crypto.createHash('sha256').update(str).digest('hex');
    const intHash=parseInt(hash,16);
    console.log(intHash);
    const dbId=intHash%4;
    console.log(dbId);
    return dbId
}

export function getShardClientByEmail(email:string) {
  const shardIndex = hashstring(email)
  return shardClient[shardIndex];
}
