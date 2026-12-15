
export function getCurrentSecond(){
    const now = new Date().getSeconds();
    return now < 30 ? (now - 30) * -1 : 30 - (now - 30)
}