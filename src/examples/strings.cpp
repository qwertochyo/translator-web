#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    cout << "Как вас зовут? ";
    cin >> name;
    string greeting = "Привет, " + name + "!";
    cout << greeting << endl;
    cout << "Длина имени: " << name.length() << endl;
    if (name == "Мир") {
        cout << "Какое совпадение!" << endl;
    }
    return 0;
}
