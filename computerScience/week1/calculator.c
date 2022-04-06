#include <cs50.h>
#include <stdio.h>

int main(void) 
{
    long x = get_long("x: ");
    long y = get_long("y: ");
    if (x > y) 
    {
        printf("x is larger than y\n");
    }
    else if (x < y)
    {
        printf("y is larger than x\n");
    }
    else
    {
        printf("x is equal y\n");
    }
}
