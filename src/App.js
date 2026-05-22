import React, { useState } from "react";
import "./styles.css";

const avaibaleItems = [
  {
    id: 1,
    name: "Chourica assada pao",
    price: 3.0
  },
  {
    id: 2,
    name: "Pao",
    price: 1.0
  },
  {
    id: 3,
    name: "Prato c/ acompanh",
    price: 7
  },
  {
    id: 30,
    name: "Prato picanha",
    price: 9.5
  },
  {
    id: 4,
    name: "Frango churrasco",
    price: 7
  },
  {
    id: 5,
    name: "1/2 Frango churrasco",
    price: 4
  },
  {
    id: 6,
    name: "Hotdog",
    price: 2.5
  },
  {
    id: 7,
    name: "Bifana no pao",
    price: 3
  },
  {
    id: 8,
    name: "Barriguinha",
    price: 3
  },
  {
    id: 9,
    name: "Fevera",
    price: 3
  },
  {
    id: 10,
    name: "Batata frita",
    price: 1
  },
  {
    id: 11,
    name: "Caldo Verde",
    price: 1.5
  },
  {
    id: 12,
    name: "Gelado",
    price: 1.5
  },
  {
    id: 13,
    name: "Melao",
    price: 1
  },
  {
    id: 14,
    name: "Fino",
    price: 1.3
  },
  {
    id: 15,
    name: "Martini c/ cerveja",
    price: 1.5
  },
  {
    id: 16,
    name: "Favaios c/ cerveja",
    price: 1.5
  },
  {
    id: 17,
    name: "vinho (copo)",
    price: 1.5
  },
  {
    id: 18,
    name: "vinho (garrafa)",
    price: 5
  },
  {
    id: 20,
    name: "Sumo lata",
    price: 1.5
  },
  {
    id: 21,
    name: "Agua",
    price: 0.7
  },
  {
    id: 22,
    name: "Cafe",
    price: 0.8
  },
  {
    id: 23,
    name: "Cuba",
    price: 2.5
  },
  {
    id: 24,
    name: "Gin",
    price: 3
  }
];

export default function App() {
  const [carts, setCart] = useState([]);

  function onAddToCart(item) {
    const hasIncrement = incrementCart(item);
    if (!hasIncrement) {
      setCart([
        ...carts,
        {
          ...item,
          qty: 1
        }
      ]);
    }
  }

  function incrementCart(item) {
    const _carts = [...carts];
    let _hasIncrement = false;

    for (let i = 0; i < _carts.length; i++) {
      if (_carts[i].id === item.id) {
        _carts[i].qty = _carts[i].qty + 1;

        setCart(_carts); // set carts
        _hasIncrement = true;
        break;
      }
    }

    return _hasIncrement;
  }

  function decrementCart(item) {
    const [_cart] = carts.filter((cart) => cart.id === item.id);

    if (_cart.qty <= 1) {
      return true;
    }

    const _carts = [...carts];
    for (let i = 0; i < carts.length; i++) {
      if (carts[i].id === item.id) {
        carts[i].qty = carts[i].qty - 1;

        setCart(_carts);
        break;
      }
    }

    return false;
  }

  function onDestroyToCart(item) {
    const hasEmpty = decrementCart(item);
    if (hasEmpty) {
      const _carts = carts.filter((cart) => cart.id !== item.id);
      setCart(_carts);
    }
  }

  const total = carts.reduce((acc, curr) => {
    return acc + curr.price * curr.qty;
  }, 0);

  function onClearCart(){
    setCart([])
  };

  function onPrint() {
    const toPrint = []
    carts.map( (item) => toPrint.push(item.qty + "-" + item.name))
    toPrint.push( "\nTOTAL: " + carts.reduce( (acc, i) => acc + i.qty*i.price, 0.0))
    const requestOptions = {
      method: 'POST',
      body: toPrint.join('\n')
    };

    fetch('http://localhost:8080/print', requestOptions).catch(rejected => {console.log(rejected);});
    onClearCart()
  };

  return (
    <div className="App">
      <div className="board">
        <div>
          <ul>
            {avaibaleItems.map((item) => (
                <li className="item-li" key={item.id}> 
                  <span className="qty">{ carts.find(e => e.id === item.id) ?  carts.find(e => e.id === item.id).qty : 0 }</span>          
                  
                  <button onClick={() => onAddToCart(item)}>adicionar</button>
                  <button disabled={!carts.some(i => i.id === item.id)} onClick={() => onDestroyToCart(item)}>
                    remover
                  </button>
                  {item.name} - {item.price.toFixed(2)}€ 
                </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footerBar">
        <h1>Total: {total.toFixed(2)}€</h1>
        <div className="footerBarButtons">
          <button className="clearButton" onClick={() => onClearCart()}>Limpar</button>
          <button className="printButton" onClick={() => onPrint()}>Imprimir</button>
        </div>

      </div>
    </div>
  );
}
