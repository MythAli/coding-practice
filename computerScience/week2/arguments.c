#include <cs50.h>
#include <stdio.h>

int main(int argc, string argv[]) 
{
    // argc stores how many words the user typed at the prompt
    // argv stores an array of these words. argv stores all the words, including what we are calling first "./arguments". So we should use argv[1].
    if (argc == 2) 
    {
    printf("Hello %s!\n", argv[1]);
    } 
    else 
    {
        printf("Hello\n");
    }
   
}