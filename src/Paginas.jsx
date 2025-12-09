export function Arboles() {
    return (
      <div className="container text-center">
        <h2>Diseños de Árboles</h2>
        <p>Aquí encontrarás diseños modernos, clásicos y minimalistas.</p>
        <div className="row mt-4">
          <div className="col-4"><div className="p-5 bg-success text-white rounded">Clásico</div></div>
          <div className="col-4"><div className="p-5 bg-light border rounded">Nevado</div></div>
          <div className="col-4"><div className="p-5 bg-primary text-white rounded">Luces LED</div></div>
        </div>
      </div>
    );
  }
  
  export function Sucursales() {
    return (
      <div className="container">
        <h2>Nuestras Sucursales</h2>
        <ul className="list-group mt-3">
          <li className="list-group-item">El prado de La Paz</li>
          <li className="list-group-item">La Feria 16 de Julio</li>
          <li className="list-group-item">Monoblock-UMSA centro paceño</li>
        </ul>
      </div>
    );
  }
  
  export function Recetas() {
    return (
      <div className="container">
        <h2> Recetas Navideñas</h2>
        <div className="row mt-3">
          <div className="col-md-6">
              <div className="card">
                  <div className="card-body">
                      <h5 className="card-title">Galletas de Jengibre</h5>
                      <p className="card-text">Harina, jengibre, canela y mucho amor.</p>
                  </div>
              </div>
          </div>
          <div className="col-md-6">
              <div className="card">
                  <div className="card-body">
                      <h5 className="card-title">Pavo Relleno</h5>
                      <p className="card-text">La receta secreta de la abuela.</p>
                  </div>
              </div>
          </div>
        </div>
      </div>
    );
  }