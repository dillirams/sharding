import { shardClient } from "./db/db";

const TOTAL_SHARDS = shardClient.length;

function hashstring(str:string):number{
    let hash=0;
    for(let i=0;i<str.length;i++){
        hash=(hash*31+str.charCodeAt(i)%TOTAL_SHARDS)
    }
    return hash
}

export function getShardClientByEmail(email:string) {
  const shardIndex = hashstring(email)
  return shardClient[shardIndex];
}
