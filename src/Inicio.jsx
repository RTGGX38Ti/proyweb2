function Inicio() {
    return (
      <div className="container-fluid">
        <div className="row mb-4 text-center">
          <h1 className="display-3 text-success fw-bold">¡Feliz Navidad!</h1>
        </div>
  
        <div className="row">
          <div className="col-md-2 bg-light border border-success rounded p-3 text-center">
            <h4 className="text-success">Niños Buenos</h4>
            <ul className="list-group list-group-flush">
              <li className="list-group-item bg-transparent">Juanito</li>
              <li className="list-group-item bg-transparent">María</li>
              <li className="list-group-item bg-transparent">Pedro</li>
            </ul>
          </div>
  
          <div className="col-md-8 px-4">
            
            <div className="row mb-4 p-4 bg-danger text-white rounded shadow-sm">
              <h3>Carta para Santa</h3>
              <form>
                <div className="mb-3">
                  <label className="form-label">Tu Nombre</label>
                  <input type="text" className="form-control" placeholder="Nombre..." />
                </div>
                <div className="mb-3">
                  <label className="form-label">¿Qué deseas este año?</label>
                  <textarea className="form-control" rows="3" placeholder="Querido Santa..."></textarea>
                </div>
                <button type="button" className="btn btn-warning w-100 fw-bold">Enviar al Polo Norte</button>
              </form>
            </div>
  
            <div className="row">
              <div className="col-md-6 mb-3">
                <div className="card h-100 border-warning">
                  <div className="card-header bg-warning fw-bold">Ofertas</div>
                  <div className="card-body">
                    <p>¡50% de descuento en Juguetes!</p>
                    <p>2x1 en Luces Navideñas</p>
                  </div>
                </div>
              </div>
              <div className="col-md-6 mb-3">
                <div className="card h-100 border-info">
                  <div className="card-header bg-info text-white fw-bold">Artículos</div>
                  <div className="card-body">
                    <p>La historia de Rodolfo el Reno.</p>
                    <p>¿Cómo envolver regalos rápido?</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
  
          <div className="col-md-2 bg-dark text-white border border-secondary rounded p-3 text-center">
            <h4 className="text-danger">Niños Malos</h4>
            <ul className="list-group list-group-flush">
              <li className="list-group-item bg-transparent text-white">Carlitos (No comió verduras)</li>
              <li className="list-group-item bg-transparent text-white">Luis (Rompió un jarrón)</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }
  
  export default Inicio;