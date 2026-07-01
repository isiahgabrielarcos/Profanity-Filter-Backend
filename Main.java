public class Main {
    void move() {
        // character moves up, down, left, or right
        // changes position (x, y, z) values
    }

    void interact() {
        // character interacts with in-game entities
        // character talks to another character
    }


    public static void main(String[] args) {
        // For discrete calculations
        int healthPointsInt = 3; 
        // For continuous and precise calculations.
        float healthPointsFloat = (float)20.0; 

        healthPointsInt -= 1;
        healthPointsFloat -= 2.2;

        System.out.println("Health Int: " + healthPointsInt);
        System.out.println("Health Float: " + healthPointsFloat);

        // For width
        int height = 540; 
        // For height
        int width = 350; 

        System.out.println("Character Dimensions Are: " + height + ", " + width);
        
        // For x position
        int x = 70; 
        // For y position
        int y = 50; 
        // For z position
        int z = 10; 
        
        System.out.println("Character 3D Position: " + x + ", " + y + ", " + z);
        
    }
}

