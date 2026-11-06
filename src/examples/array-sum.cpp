#include <iostream>
using namespace std;

int sum(int values[], int size) {
    int total = 0;
    for (int i = 0; i < size; i++) {
        total += values[i];
    }
    return total;
}

int main() {
    int numbers[5] = {3, 1, 4, 1, 5};
    cout << "Сумма: " << sum(numbers, 5) << endl;
    return 0;
}
