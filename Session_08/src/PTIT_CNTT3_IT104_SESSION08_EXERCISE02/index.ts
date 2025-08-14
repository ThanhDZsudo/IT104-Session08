function mess<T extends boolean>(value: T){
    if(value){
        console.log("Xin chao");
    }else{
        console.log("Tam biet")
    }
}
mess(true);
mess(false);