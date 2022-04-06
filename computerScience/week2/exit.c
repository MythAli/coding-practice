#include <cs50.h>
#include <stdio.h>

// The int return value for main is just the number that says whether an error or problem happened. So if the user for instance did not input something correctly, we can just return any non 0 value like 1. We can make it so that each number represents a certain type of error. This exit number or exit code is similar to what is used by windows, Mac, etc... as error codes.

int main(int argc, string argv[]) 
{
    if (argc != 2) 
    {
        printf("Missing command line arguments\n");
        return 1;
    }
   return 0;
}