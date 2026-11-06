#include <iostream>
using namespace std;

int main() {
    int n = 0;
    while (true) {
        n++;
        if (n % 2 == 0) {
            continue;
        }
        if (n > 9) {
            break;
        } else {
            cout << n << " ";
        }
    }
    cout << endl;
    return 0;
}
