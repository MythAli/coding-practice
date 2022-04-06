#include <cs50.h>
#include <stdio.h>

int main(void) 
{
    int n = get_int("How many scores: ");
    int scores[n];

    int result = 0;

    for (int i = 0; i < n; i++){
        scores[i] = get_int("Score: ");
        result += scores[i];
    }

    printf("Average %f\n", result / (n + .0));
}