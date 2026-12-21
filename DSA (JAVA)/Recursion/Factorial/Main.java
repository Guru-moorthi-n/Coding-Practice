public class Main {
    public static void main(String[] args) {
        int num = 5;
        int result = fact(num);

        System.out.println(result);
    }

    public static int fact(int i){
        if(i!=0){
            return i*fact(i-1);
        }
        return 1;
    }
}